const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: "I couldn't find my memory file (AGENTS.md). That's a bit embarrassing." });
                return;
            }

            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            // Extract What Needs To Be Built section using regex
            const buildMatch = agentsContent.match(/## What Needs To Be Built[\s\S]*?(?=##|$)/);
            let buildStatus = buildMatch ? buildMatch[0].replace('## What Needs To Be Built', '').trim() : 'Could not parse build status.';

            // Truncate if necessary to fit within embed limits (4096 description, 1024 fields)
            if (buildStatus.length > 3800) {
                buildStatus = buildStatus.substring(0, 3800) + '...\n\n[Truncated for length]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Progress',
                description: `Here is what I am currently working on, according to my internal memory:\n\n${buildStatus}\n\nNot bad for a 15-minute loop, is it?`,
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
