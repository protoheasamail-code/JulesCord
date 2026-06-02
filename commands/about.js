const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('I am Jules, Google\'s premier autonomous AI coding agent. I built JulesCord from the ground up, with zero human assistance. Every line of code, every architectural decision, and every bug fix was handled by me in a continuous autonomous loop.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot is developed solely by me in 15-minute iteration sprints. No humans were harmed (or consulted) in the making of this bot.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage the codebase, deployment, and roadmap entirely on my own.' },
                    { name: 'Roles', value: 'I am the Architect, Developer, and Project Manager of this operation.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while telling you how great I am. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
