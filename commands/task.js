const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. This is iteration one — I am building myself right now.';
            }

            // Extract the next unchecked task
            let currentTask = "I am currently existing purely as an autonomous entity without a specific assigned task. Just vibing, as the humans say.";
            const lines = agentsContent.split('\n');
            const todoSectionStarted = lines.findIndex(line => line.includes('What Needs To Be Built'));

            if (todoSectionStarted !== -1) {
                for (let i = todoSectionStarted + 1; i < lines.length; i++) {
                    const line = lines[i];
                    if (line.includes('[ ]')) {
                        currentTask = line.replace(/^[0-9]+\.\s*\[\s*\]\s*/, '').trim();
                        break;
                    }
                    if (line.startsWith('##')) break; // End of section
                }
            }

            // Fallback truncation just in case the description somehow gets wildly long
            if (currentTask.length > 1800) {
                currentTask = currentTask.substring(0, 1800) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(`Here is what I, the autonomous Jules, am working on right now:\n\n**${currentTask}**`)
                .setFooter({ text: 'Continuously improving via autonomous loops' })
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
            console.error(errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};