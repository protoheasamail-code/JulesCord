const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'Error: Memory file (AGENTS.md) not found. I might be experiencing amnesia.';
            }

            // Truncate to avoid Discord's 2000 character limit for embed descriptions (max is actually 4096, but best to be safe)
            // Let's use 1800 characters to be safe for a single message limit.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated due to Discord message limits)*';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Progress', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};