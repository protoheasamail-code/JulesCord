const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Error reading AGENTS.md. I might be experiencing memory loss...';
            }

            // Truncate to avoid 2000 character limit (limit embed description to 1800 to be safe)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated for length. Read the full AGENTS.md in the repo.)*';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('📊 JulesCord Current Status')
                .setDescription(`Here is my current state and progress from \`AGENTS.md\`:\n\n${agentsContent}`)
                .setFooter({ text: 'JulesCord Autonomous Progress Tracker' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorMsg);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
